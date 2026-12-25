export function displayVersion(version: string): string {
  return version.replace(/^(\d+\.\d+)\.\d+(-Prabsky)$/, '$1$2')
}
