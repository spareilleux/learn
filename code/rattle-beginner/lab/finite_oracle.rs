// Educational finite comparison, not a Rattle proof; NOT_RUN.
fn host(balance: i16, amount: i16, mutant: bool) -> Option<i16> {
    if !(0..=50).contains(&balance) || !(0..=50).contains(&amount) || amount > balance {
        return None;
    }
    Some(if mutant { balance } else { balance - amount })
}

// Independent relation: search for the unique nonnegative remainder whose sum is the input.
fn oracle(balance: i16, amount: i16) -> Option<i16> {
    if !(0..=50).contains(&balance) || !(0..=50).contains(&amount) {
        return None;
    }
    (0..=50).find(|&candidate| candidate + amount == balance)
}

fn main() {
    let args: Vec<String> = std::env::args().skip(1).collect();
    let mutant = match args.as_slice() {
        [] => false,
        [arg] if arg == "--mutant" => true,
        _ => { eprintln!("usage: finite_oracle [--mutant]"); std::process::exit(3); }
    };
    let (mut admitted, mut refused, mut different) = (0, 0, 0);
    for balance in 0..=50 {
        for amount in 0..=50 {
            let wanted = oracle(balance, amount);
            if wanted.is_some() { admitted += 1; } else { refused += 1; }
            if host(balance, amount, mutant) != wanted { different += 1; }
        }
    }
    let external_bound_negatives = [(-1,0),(0,-1),(51,0),(50,51),(256,0),(0,256)];
    for (balance, amount) in external_bound_negatives {
        assert_eq!(host(balance, amount, mutant), None);
        assert_eq!(oracle(balance, amount), None);
    }
    println!("model pairs={} admitted={} refused={} different={} boundary-negatives=6", admitted + refused, admitted, refused, different);
    assert_eq!((admitted, refused), (1326, 1275));
    if different != 0 { std::process::exit(2); }
}
