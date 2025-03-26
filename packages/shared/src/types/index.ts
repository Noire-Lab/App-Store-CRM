export class AppResponse<T = undefined> {
  public result?: T | undefined;
  public error?: string;
  public isError?: boolean;
  public isSuccess?: boolean;

  constructor(isSuccess: boolean, result?: T | undefined, error?: string) {
    if (isSuccess) {
      this.result = result;
      this.isError = false;
      this.isSuccess = true;
    } else {
      this.error = error;
      this.result = undefined;
      this.isError = true;
      this.isSuccess = false;
    }
  }
}

export type CounterNames<T> = T | "APPS" | "ACCOUNTS" | "CLICK";

export type NonNullableFields<T> = {
  [P in keyof T]-?: NonNullable<T[P]>; // -? removes optional
};
