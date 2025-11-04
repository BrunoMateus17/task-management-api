import { Body, Controller, Post, Get, Param, Put, Delete, Query, UseGuards } from '@nestjs/common';
import { FindAllParameters, TaskDto, TaskStatusEnum , TaskRouteParameters } from './task.dto';
import { TaskService } from './task.service';
import { AuthGuard } from 'src/auth/auth.guard';
import { v4 as uuid } from 'uuid';

@UseGuards(AuthGuard)
@Controller('task')
export class TaskController {
    constructor(private readonly taskService:TaskService){}
    @Post()
    async acreate(@Body() task: TaskDto) : Promise<TaskDto>{
        return await this.taskService.create(task);
    }

    @Get('/:id')
    async findById(@Param('id') id:string): Promise<TaskDto>{
        return await this.taskService.findById(id)
    }

    @Put("/:id")
    async update(@Param() params: TaskRouteParameters,  @Body() task: TaskDto){
        return await this.taskService.update(params.id,task);
    }

    @Delete('/:id')
    async delete(@Param('id') id: string){
        return await this.taskService.delete(id);
    }

    @Get()
    async findAll(@Query() Params: FindAllParameters): Promise<TaskDto[]>{
        return await this.taskService.findAll(Params);
    }
}


