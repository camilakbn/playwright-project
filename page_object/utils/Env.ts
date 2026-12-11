// Lê uma variável de ambiente (do .env localmente, ou dos secrets no GitHub Actions).
// Se ela não existir, o teste falha com uma mensagem clara em vez de um erro confuso no fill().
export function getEnv(name: string): string {
    const value = process.env[name];
    if (!value) {
        throw new Error(`Variável de ambiente "${name}" não definida. Confira o arquivo .env (local) ou os secrets do GitHub (CI).`);
    }
    return value;
}
