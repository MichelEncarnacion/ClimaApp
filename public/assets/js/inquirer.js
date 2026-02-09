// npm install inquirer Checar en el JSON el dependecies de inquirer

import inquirer from "inquirer";
const colors = await import('colors')

const menu = [{
    type: 'list',
    name: 'menu_opt',
    message: 'Selecciona una opcion:',
    choices: [{
        value: 1,
        name: `${colors.default.green('1.')} Buscar ciudad`

    },
    {
        value: 2,
        name: `${colors.default.green('2.')} Historial`
    },
    {
        value: 0,
        name: `${colors.default.green('0.')} Salir`
    }


    ]
}]

export const inquirer_menu = async () => {
    //console.clear()
    console.log(colors.default.blue('==========================='));
    console.log(colors.default.blue('=  Selecciones una opcion ='));
    console.log(colors.default.blue('==========================='));

    const { menu_opt } = await inquirer.prompt(menu)
    return menu_opt
}


export const pausa = async () => {

    await inquirer.prompt({
        type: 'input',
        name: 'pausa_opt',
        message: `Presiona ${colors.default.yellow('<<ENTER>>')} para continuar`
    }
    )
}

export const capturaEntrada = async (message) => {
    const respuesta = await inquirer.prompt([{
        type: 'input',
        name: 'resp',
        message,
        validate: (entrada) => {
            if (entrada.length === 0) {
                return 'Por favor, ingresa un valor'
            }
            return true
        }
    }])

    return respuesta.resp
}

export const confirmar = async (message) => {
    const { ok } = await inquirer.prompt([
        {
            type: 'confirm',
            name: 'ok',
            message,
            default: false
        }
    ])
    return ok
}

export const listadoCiudades = async (listado = []) => {
    let cont = 0;

    const choices = listado.map((ciudad) => {
        cont++
        return {
            value: ciudad.id,
            name: colors.default.green(cont.toString() + '.') + ' ' + ciudad.nombre
        }
    });



    choices.unshift({
        value: 0,
        name: `${colors.default.red('0.')} ${colors.default.red('Cancelar')}`
    })


    const respuesta = await inquirer.prompt([
        {
            type: 'list',
            name: 'resp',
            message: 'Selecciona una ciudad:',
            choices
        }
    ])
    return respuesta.resp

}