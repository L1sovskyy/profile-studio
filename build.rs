fn main() {
    let kits = std::path::PathBuf::from(std::env::var_os("ProgramFiles(x86)").unwrap())
        .join("Windows Kits/10/bin");
    let rc = std::fs::read_dir(kits)
        .unwrap()
        .flatten()
        .map(|d| d.path().join("x64/rc.exe"))
        .filter(|p| p.exists())
        .max()
        .unwrap();
    let res = std::path::PathBuf::from(std::env::var_os("OUT_DIR").unwrap()).join("app.res");
    assert!(std::process::Command::new(rc)
        .arg("/fo")
        .arg(&res)
        .arg("app.rc")
        .status()
        .unwrap()
        .success());
    println!("cargo:rustc-link-arg={}", res.display());
    for file in ["logo.ico", "app.rc", "dist/index.html"] {
        println!("cargo:rerun-if-changed={file}");
    }
}
