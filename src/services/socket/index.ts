export * from './events'

export function createSocketClient(_url: string) {
  return {
    connect() {},
    disconnect() {},
    on(_event: string, _handler: (...args: unknown[]) => void) {},
    emit(_event: string, _payload?: unknown) {},
  }
}
