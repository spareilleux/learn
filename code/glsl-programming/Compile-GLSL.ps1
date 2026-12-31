[CmdletBinding()]param([Parameter(Mandatory)][string]$Compiler,[string]$Validator,[Parameter(Mandatory)][string]$OutputDirectory)
$ErrorActionPreference='Stop'
$compilerPath=(Resolve-Path -LiteralPath $Compiler).Path
if(!(Test-Path -LiteralPath $compilerPath -PathType Leaf)){throw 'compiler file required'}
$validatorPath=if($Validator){(Resolve-Path -LiteralPath $Validator).Path}else{$null}
if($validatorPath-and!(Test-Path -LiteralPath $validatorPath -PathType Leaf)){throw 'validator file required'}
$out=[IO.Path]::GetFullPath($OutputDirectory)
if(Test-Path -LiteralPath $out){throw 'output directory already exists; do not overwrite'}
New-Item -ItemType Directory -Path $out|Out-Null
$version=& $compilerPath --version|Out-String
if($LASTEXITCODE-ne0){throw 'compiler version query failed'}
$validatorVersion=if($validatorPath){$v=& $validatorPath --version|Out-String;if($LASTEXITCODE-ne0){throw 'validator version query failed'};$v}else{'NOT_RUN'}
$rows=@()
foreach($f in (Get-ChildItem -LiteralPath $PSScriptRoot -File|Where-Object Extension -in '.vert','.frag','.comp'|Sort-Object Name)){
 $bin=Join-Path $out ($f.Name+'.spv')
 $log=Join-Path $out ($f.Name+'.compile.log')
 & $compilerPath -V --target-env vulkan1.0 $f.FullName -o $bin *> $log
 $ec=$LASTEXITCODE
 $row=[ordered]@{source=$f.Name;sourceSha=(Get-FileHash $f.FullName).Hash;compilerExit=$ec;binarySha=$null;validatorExit='NOT_RUN'}
 if($ec-eq0-and(Test-Path -LiteralPath $bin -PathType Leaf)){
   $row.binarySha=(Get-FileHash -LiteralPath $bin).Hash
   if($validatorPath){& $validatorPath --target-env vulkan1.0 $bin *> (Join-Path $out ($f.Name+'.validate.log'));$row.validatorExit=$LASTEXITCODE}
 }
 $rows+=,$row
 [ordered]@{target='vulkan1.0';compilerSha=(Get-FileHash -LiteralPath $compilerPath).Hash;compilerVersion=$version;validatorSha=if($validatorPath){(Get-FileHash -LiteralPath $validatorPath).Hash}else{$null};validatorVersion=$validatorVersion;stages=$rows;hostPipeline='NOT_RUN';native='NOT_RUN'}|ConvertTo-Json -Depth 6|Set-Content (Join-Path $out 'receipt.json') -Encoding utf8
 if($ec-ne0-or!$row.binarySha-or($validatorPath-and$row.validatorExit-ne0)){throw "stage failed: $($f.Name), receipt preserved"}
}
Write-Output "Compiled $($rows.Count) stages; host and native remain NOT_RUN."
