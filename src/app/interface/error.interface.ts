export interface TError {
  path : string,
  message : string
}

export interface TErrorResponse {
  success : boolean,
  message : string,
  errorSource : TError[],
  statusCode? : number,
  stack? : string
  error? : unknown
}