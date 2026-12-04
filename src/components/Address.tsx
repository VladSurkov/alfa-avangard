/** Адреса, у якій номер будинку («314-Б») ніколи не розривається на два рядки */
export function Address({ value }: { value: string }) {
  const i = value.lastIndexOf(' ')
  if (i < 0) return <>{value}</>
  return <>{value.slice(0, i)} <span style={{ whiteSpace: 'nowrap' }}>{value.slice(i + 1)}</span></>
}
