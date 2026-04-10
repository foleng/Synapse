export class HttpException extends Error {
  constructor(
    public readonly message: string,
    public readonly status: number
  ) {
    super(message);
  }

  getResponse() {
    return {
      statusCode: this.status,
      message: this.message,
    };
  }
}

// 预定义几个常用的
export class NotFoundException extends HttpException {
  constructor(msg: string = 'Not Found') { super(msg, 404); }
}

export class ForbiddenException extends HttpException {
  constructor(msg: string = 'Forbidden') { super(msg, 403); }
}