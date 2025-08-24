
import { Controller, Get, Post, Body, Query, Delete, Param, Put } from '@nestjs/common';
import { PackagesService } from './packages.service';

@Controller('packages')
export class PackagesController {
  constructor(private readonly packagesService: PackagesService) {}

  @Get()
  getAll() {
    return this.packagesService.getAll();
  }

  @Post()
  create(@Body() body: any) {
    return this.packagesService.create(body);
  }

  @Get('search')
  search(@Query('q') q: string) {
    return this.packagesService.search(q);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: any) {
    return this.packagesService.update(Number(id), body);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.packagesService.delete(Number(id));
  }

  @Post('purchase')
  purchase(@Body() body: { studentId: number; packageId: number }) {
    return this.packagesService.purchase(body.studentId, body.packageId);
  }

    @Get(':id')
  getById(@Param('id') id: string) {
    const pkg = this.packagesService.findById(Number(id));
    if (!pkg) throw new Error('Package not found');
    return pkg;
  }
}
