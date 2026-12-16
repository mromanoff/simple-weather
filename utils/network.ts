/** Why a request failed, judged when it failed: no connection, or the service didn't answer. */
export const failureKind = (): 'offline' | 'service' =>
  navigator.onLine === false ? 'offline' : 'service';
