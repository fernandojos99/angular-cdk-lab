import { Component, OnInit,Inject, Output } from '@angular/core';
import { DialogRef ,DIALOG_DATA} from '@angular/cdk/dialog';
import { faClose, faCheckToSlot, faBars, faUser, faTag, faCheckSquare, faClock } from '@fortawesome/free-solid-svg-icons';
import { ToDo } from 'src/app/models/todo.model';

// Esto es  por buena practica para tener un buen tipado 
interface InputData{
  todo:ToDo;
}
interface OutputData{
    rta:boolean;
}

@Component({
  selector: 'app-todo-dialog',
  templateUrl: './todo-dialog.component.html'
})
export class TodoDialogComponent implements OnInit {

  faClose = faClose;
  faCheckToSlot = faCheckToSlot;
  faBars = faBars;
  faUser = faUser;
  faTag = faTag;
  faCheckSquare = faCheckSquare;
  faClock = faClock;

  todo!:ToDo;

  constructor(
    private dialogRef: DialogRef<OutputData>,
    @Inject(DIALOG_DATA)  data: InputData) 
  { 
    this.todo=data.todo;
    console.log(data);
        //el data contine la estructura del ToDo en el 
        //siguiente lugar info sobre demasiadas cosas que salen del
        //alcance delcurso
  }

  ngOnInit(): void {
  }
  /**Este metodo cierra el modal sin info */
  close() {
    this.dialogRef.close();
  }
  /**Este metodo manda info mientras cierra el modal */
  closeWithRta(rta:boolean){
    this.dialogRef.close({rta})
  }


}
