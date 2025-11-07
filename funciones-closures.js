function toDoList(){
    const tareas = [];

    const validaDatos = {
        fecha: (fecha) => {
            fecha = fecha ?? null;
            if(fecha === null || fecha.split("/").length !== 3) return false;
            const fechaFormateada = fecha.split("/").reverse().join("/");
            return (new Date(fechaFormateada) !== 'Invalid Date');
        },
        hora: (hora) => {
            if(hora === null) return false;
            const arrHora = hora.split(":");
            if(arrHora.length !== 2) return false;
            arrHora[0] = parseInt(arrHora[0]);
            arrHora[1] = parseInt(arrHora[1]);
            return arrHora[0] >= 0 && arrHora[0] <= 23 && arrHora[1] >= 0 && arrHora[1] <= 59;
        },
        descripcion: (descripcion) => descripcion !== null && descripcion.length > 3
    }

    const formatearSalidaLista = (tareas) => {
        const tasks = tareas.map((tarea, index) => [index, tarea.fecha, tarea.hora, tarea.descripcion, tarea.completado ? 'Completada' : 'Pendiente'].join(' - '));
        return tasks.join('\n');
    }

    return {
        crearTarea: function(fecha, hora, descripcion){
            if(validaDatos.fecha(fecha) && validaDatos.hora(hora) && validaDatos.descripcion(descripcion)){
                tareas.push({fecha, hora, descripcion, completado: false});
                return 'Tarea creada exitosamente';
            }else{
                return 'Los datos ingresados son incorrectos';
            }
        },

        completarTarea: function(idTarea){
            tareas[idTarea].completado = true;
            return `Tarea ${tareas[idTarea].descripcion} completada`;
        },

        eliminarTarea: function(idTarea){
            const tareaEliminada = tareas[idTarea];
            tareas.splice(idTarea, 1);
            return `Tarea ${tareaEliminada.descripcion} eliminada`;
        },

        filtrar: function(campo = 'completado', valor = true){
            return formatearSalidaLista(tareas.filter(tarea => tarea[campo] === valor));
        },

        listar: function(){
            const tareasOrdenadas = tareas.sort((a, b) => (a !== null && b !== null) ? a.fecha.localeCompare(b.fecha) : (a === null) ? -1 : 1);
            return formatearSalidaLista(tareasOrdenadas);
        },
    }
}


const tareas1 = toDoList();
console.log(tareas1.crearTarea('09/12/2025','19:30','Pasear al perro'),'\n');
console.log(tareas1.crearTarea('25/12/2025','20:00','Ocultar los regalos'),'\n');
console.log(tareas1.crearTarea('123456','10:00','Pagar boleta de la luz'),'\n');
console.log(tareas1.crearTarea('30/11/2025','10:00',null),'\n');
console.log('Listando tareas\n',tareas1.listar(),'\n');
console.log(tareas1.completarTarea(0),'\n');
console.log('Listando tareas\n',tareas1.listar(),'\n');
console.log(tareas1.eliminarTarea(1),'\n');
console.log('Listando tareas\n',tareas1.listar(),'\n');
console.log('Mostrando tareas completadas\n',tareas1.filtrar('completado'),'\n');
console.log('Mostrando tareas pendientes\n',tareas1.filtrar('completado', false),'\n');

const tareas2 = toDoList();
console.log(tareas2.crearTarea('01/01/2026','19:30','Pasear al Hipopotamo.'),'\n');
console.log(tareas2.crearTarea('31/20/2026','12:30','Dar de comer a la jirafa.'),'\n');
console.log(tareas2.crearTarea('01/02/2026','12:00','Partir al aeropuerto.'),'\n');
console.log(tareas2.crearTarea('10/01/2026','11:45','Retirar automovil del taller.'),'\n');
console.log(tareas2.crearTarea(null, null, null),'\n');
console.log('Listando tareas\n',tareas2.listar(),'\n');
console.log(tareas2.completarTarea(0),'\n');
console.log('Listando tareas\n',tareas2.listar(),'\n');
console.log(tareas2.eliminarTarea(2),'\n');
console.log('Listando tareas\n',tareas2.listar(),'\n');
console.log('Mostrando tareas completadas\n',tareas2.filtrar(),'\n');
console.log('Mostrando tareas pendientes\n',tareas2.filtrar('completado', false),'\n');

console.log('******* TAREAS 1 *******','\n');
console.log(tareas1.listar(),'\n');
console.log('******* TAREAS 2 *******','\n');
console.log(tareas2.listar());