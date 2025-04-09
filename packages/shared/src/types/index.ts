export class AppResponse<T = undefined> {
  public result?: T | undefined;
  public error?: string;
  public isError?: boolean;
  public isSuccess?: boolean;

  constructor(isSuccess: boolean, result?: T | undefined, error?: string) {
    this.result = result;
    if (isSuccess) {
      this.isError = false;
      this.isSuccess = true;
    } else {
      this.error = error;
      this.isError = true;
      this.isSuccess = false;
    }
  }
}

export type CounterNames<T> =
  | T
  | "CLICK"
  | "ACCOUNT"
  | `ACCOUNT${number}` // No space
  | `APPS${number}`
  | `CLICK${number}`;

export type NonNullableFields<T> = {
  [P in keyof T]-?: NonNullable<T[P]>; // -? removes optional
};

export type TimeRange =
  | "today"
  | "yesterday"
  | "last7days"
  | "last30days"
  | "thisMonth"
  | "lastMonth";
