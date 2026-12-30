#  Pràctica 2 - HTML + CSS + JS  
## index.html
Con este archivo sirve para explicar un horario, y crear un pequeño formulario para el usuario.

Al principio de la página hay un apartado explicativo del mi nombre y mi horario. Mi nombre está puesto en negrita que lo he podido realizar con etiqueta **`<strong>`**. Luego para poder poner la ralla de separación con **`<hr>`**.

![Imagen de la parte superior](indice-principal.PNG)

### Mi horario
He creado un tabla donde pone todo mi horario con todas las asignaturas y horarios. 

> - **`<table>`**: Indicamos que vamos a crear una tabla.
> - **`<tbody>`**: Contiene los horarios y las asingnaturas.
> - **`<thead>`**: Contiene los días de las semanas.
> - **`<tr>`**: Crea una fila.
> -  **`<th>`**: Crea una celda de encabezado.
> -  **`<td>`**: Crea una celda normal.

También he utilizado  **`<class>`** para identificar las asignaturas y poder aplicar el color con el CSS. He organizado el horario por filas (horas) y columnas (días).

![Imagen de mi horario](tabla.PNG)

### Datos de contacto 

He creado un pequeño formulario para que el usuario pueda enviar sus datos con un botón, para poder enviarlo. 

>  - **`<form>`**: Indica que empezamos ha crear el formulario.
>  - **`action="recollir-dades.html"`**: Indica a que página enviamos los datos que introduce el usuario.

Las siguientes etiquetas son las que he utilizado para poder crear el campo de **Nombre completo** y **Correo eletronico**.

> - **`<label>`**: Crea el texto que identifica el campo.
> - **`<br>`**: Hace un salto de línea.
> - **`<input>`**: Para escribir.
> -  **`placeholder`**: Muestra un ejemplo dentro de la casilla.
> -   **`required`**: Obliga a rellenar el campo.

Y los siguientes para crear el bóton

> -  **`input`**: Crea un elemento del formulario.
> -   **`type="submit"`**: Crea un bóton para poder envíar el formulario, con los datos que ha puesto el usuario.
> -    **`values= "Desar"`**: Pone el texto que aparecerá en el bóton.

  ![Imagen del formulario](formulario.PNG)

### Resultado final 

Parte 1:
  ![Imagen del resultado final](resultadofinal-1.PNG)


Parte 2: 
  ![Imagen del resultado final](resultadofinal-2.PNG)

## Recollir-dades.html

Es la página donde aparecen los datos que ha introducido el usuario en nuestro **`<index.hmtl>`**.

> - **`<!DOCTYPE html>`**: Indica que el documento utiliza HMTL 5.
> - **`<html lang= "ca">`**: Indica que la página está en catalán.
> - **`<head>`**: Contiene información de la página.
> - **`<meta charset="UTF-8">`**: Nos va a permitir que en nuestra página pueda contener caracteres especiales.
> - **`<title>Dades</title>`**: Pone el título de la página.

Para el contenido de la página, he utilizado las siguientes etiquetas:

> - **`<body>`**: Contiene lo que va a mostrar la página.
> - **`<h1>`**: Crea un título.
> - **`<h2>`**: Crea un subtítulo.
> - **`<hr>`**: Separa contenido.
> - **`id="resultat-nom"`**: Indentificar para el JavaScript.
> - **`<a>`**: Crea un enlace.
> - **`href="index.html"`**: Indica a la página que volverá el enlace.

  ![Imagen de los datos recogidos](dadesrecollides.PNG)
