#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
export JAVA_HOME="${JAVA_HOME:-/opt/homebrew/Cellar/openjdk@21/21.0.10/libexec/openjdk.jdk/Contents/Home}"
export PATH="$JAVA_HOME/bin:$PATH"
set -a; source "$ROOT/.env"; set +a
mkdir -p "$ROOT/infrastructure/logs"
cd "$ROOT/backend"
if [[ ! -f target/cartera-digital-unad-0.1.0-SNAPSHOT.jar ]]; then
  mvn -q -DskipTests package
fi
exec java -jar target/cartera-digital-unad-0.1.0-SNAPSHOT.jar
