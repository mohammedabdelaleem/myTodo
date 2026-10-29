
 type Task = {
  readonly Id:number ;
  readonly PriorityNumber:number;
  readonly Text : string;
  readonly IsCompleted : boolean;
}

type TaskList = Task[];

export type {Task , TaskList}