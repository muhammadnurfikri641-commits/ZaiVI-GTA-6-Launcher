export function displayVersion(version: string): string {
  return version.replace(/^(\d+\.\d+)\.\d+(-Mamamia)$/, '$1$2')
}
