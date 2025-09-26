import { Catch, ExceptionFilter, ArgumentsHost, HttpException, HttpStatus } from '@nestjs/common';
import { AxiosError } from 'axios';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const res = ctx.getResponse();

    // Mapear AxiosError desde el servicio Python
    if ((exception as AxiosError)?.isAxiosError) {
      const axiosErr = exception as AxiosError;
      const status = axiosErr.response?.status ?? HttpStatus.BAD_GATEWAY;
      const data = axiosErr.response?.data ?? { error: 'Upstream error' };
      return res.status(status).json(data);
    }

    if (exception instanceof HttpException) {
      return res.status(exception.getStatus()).json(exception.getResponse());
    }

    // Fallback
    return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({ error: 'Internal Server Error' });
  }
}
