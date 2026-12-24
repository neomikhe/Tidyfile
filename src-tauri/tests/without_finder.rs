#![cfg(target_os = "macos")]
#![allow(clippy::unwrap_used, clippy::expect_used, clippy::panic)]

use std::fs;
use std::os::unix::fs::PermissionsExt;
use std::process::Command;

use tempfile::TempDir;
use tidyfile_lib::executor::{Collision, Executor, Outcome};
use tidyfile_lib::journal::{Journal, Operation};

const REFUSED_COPY: &str = "a_refused_copy_leaves_nothing_behind";

// WHY: with no osascript on the PATH every request to Finder fails, as when the user denies the permission
#[test]
fn a_failed_operation_cleans_up_even_when_finder_cannot_be_asked() {
    let child = Command::new(std::env::current_exe().unwrap())
        .args(["--exact", REFUSED_COPY, "--ignored"])
        .env("PATH", "/var/empty")
        .output()
        .unwrap();

    let report = String::from_utf8_lossy(&child.stdout);
    assert!(child.status.success(), "{report}");
    assert!(report.contains("1 passed"), "{report}");
}

#[test]
#[ignore = "run by a_failed_operation_cleans_up_even_when_finder_cannot_be_asked"]
fn a_refused_copy_leaves_nothing_behind() {
    let root = TempDir::new().unwrap();
    let source = root.path().join("locked.pdf");
    let copies = root.path().join("copies");
    fs::write(&source, "cannot be read").unwrap();
    fs::set_permissions(&source, fs::Permissions::from_mode(0o000)).unwrap();
    let copy = Operation::Copy {
        from: source,
        to: copies.join("locked.pdf"),
    };

    let outcomes = Executor::new(Journal::open_in_memory().unwrap())
        .apply("batch", &[copy], Collision::Suffix)
        .unwrap();

    assert!(matches!(outcomes[..], [Outcome::Failed(_)]), "{outcomes:?}");
    assert_eq!(fs::read_dir(copies).unwrap().count(), 0);
}
