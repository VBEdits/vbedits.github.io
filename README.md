# vbedits.github.io

La raiz de `https://vbedits.github.io/`.

Existe por una razon concreta: **AdMob verifica una aplicacion buscando un
`app-ads.txt` en la RAIZ del dominio del desarrollador** que figura en su ficha
de Google Play. Las paginas legales viven en el repositorio
`loregiver-legal`, que se sirve en `/loregiver-legal/`, y ahi el rastreador de
Google no lo mira: tiene que estar en `/app-ads.txt`.

Si algun dia AdMob dice que no puede verificar la aplicacion, lo primero que
hay que comprobar es que esta direccion siga respondiendo:

    https://vbedits.github.io/app-ads.txt

El identificador de editor que lleva dentro (`pub-...`) es el de la cuenta de
AdMob y es publico a proposito: todo el sentido del fichero es que cualquiera
pueda leerlo y saber quien tiene permiso para vender el inventario de estas
aplicaciones.
