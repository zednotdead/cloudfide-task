{
  inputs = {
    nixpkgs.url = "github:nixos/nixpkgs/nixpkgs-unstable";
    nixpkgs-playwright.url = "github:nixos/nixpkgs/0fd2db475afdde93c9e4b1625aafb8eb41b99807";
  };

  outputs = {
    self,
    nixpkgs,
    nixpkgs-playwright,
  }: let
    system = "x86_64-linux";
    pkgs = import nixpkgs {inherit system;};
    pkgs-playwright = import nixpkgs-playwright {inherit system;};
  in {
    devShells.${system}.default = pkgs.mkShell {
      packages = [
        pkgs.nodejs_24
        pkgs-playwright.playwright
      ];
      shellHook = ''
        export PLAYWRIGHT_NODEJS_PATH="${pkgs.nodejs_24}/bin/node";
        export PLAYWRIGHT_BROWSERS_PATH="${pkgs-playwright.playwright-driver.browsers}";
      '';
    };
  };
}
