import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'pluralpipe',
})
export class PluralpipePipe implements PipeTransform {
  transform(count:number,one:string,many:string=one +'s'): string {
    return `${count} ${count === 1 ? one :many}`;
  }
}
