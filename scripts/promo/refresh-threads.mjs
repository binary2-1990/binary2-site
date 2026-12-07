// Threadsの長期トークン（60日）を延長し、新しいトークンを標準出力に出す。
// GitHub Actionsが週1回実行し、出力をリポジトリのSecret THREADS_TOKEN に保存し直す。
const token = process.env.THREADS_TOKEN
if (!token) {
  console.error('THREADS_TOKEN が未設定です')
  process.exit(1)
}
const url = new URL('https://graph.threads.net/refresh_access_token')
url.searchParams.set('grant_type', 'th_refresh_token')
url.searchParams.set('access_token', token)
const res = await fetch(url)
const body = await res.json().catch(() => ({}))
if (!res.ok || !body.access_token) {
  console.error(`延長に失敗しました ${res.status}: ${JSON.stringify(body.error ?? body)}`)
  process.exit(1)
}
console.error(`延長しました（有効期限まで約${Math.round((body.expires_in ?? 0) / 86400)}日）`)
process.stdout.write(body.access_token)
