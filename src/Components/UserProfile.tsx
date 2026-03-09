// Definimos unas props muy sencillas para mantener la buena costumbre con TypeScript
interface ProfileProps {
    name: string;
    role: string;
    bio: string;
}

function UserProfile() {
  // Simulamos los datos que vendrían de las props
  const user: ProfileProps = {
    name: "Victor Hernández",
    role: "Desarrollador Full Stack",
    bio : "aprendiendo React y Tailwind CSS para crear interfaces modernas y responsivas. Me interesa el desarrollo web y siempre estoy buscando nuevos desafíos para mejorar mis habilidades.  "
  }
  return (
    /* 1. EL CONTENEDOR PRINCIPAL (MAIN)
      - min-h-screen: Ocupa todo el alto visible de la pantalla.
      - bg-slate-100: Color de fondo gris muy claro.
      - p-4 md:p-8: Padding dinámico (pequeño en móvil, más grande en escritorio).
      - flex items-center justify-center: Centra la tarjeta horizontal y verticalmente.
    */
   <main className="min-h-screen bg-slate-100 p-4 md:p-8 flex items-center justify-center">
    {/* 2. LA TARJETA (Responsiva)
        - w-full: Ocupa todo el ancho disponible en móviles...
        - max-w-sm md:max-w-md: ...pero nunca pasará de este ancho máximo.
        - bg-white: Fondo blanco para contrastar con el main.
        - rounded-2xl shadow-xl: Bordes muy redondeados y sombra pronunciada. */}
      <div className="w-full max-w-sm md:max-w-md bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">

        {/* Cabecera decorativa de la tarjeta (Color de fondo fuerte) */}
        <div className="h-24 bg-indigo-600"></div>

        {/* Contenido de la tarjeta */}
        <div className="p-6 md:p-8 flex flex-col items-center text-center">
        {/* Avatar simulado (Un círculo con color de fondo y texto) */}
            <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center -mt-16 mb-4 border-4 border-white shadow-sm">
                <span className="text-3xl font-bold text-indigo-600">A</span>
            </div>
        {/* 3. COLORES Y TAMAÑOS DE TEXTO */}
          {/* Nombre: Grande y oscuro */}
        <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-1">
            {user.name}
        </h2>
        {/* Rol: Mediano y color de acento (índigo) */}
        <p className="text-sm font-semibold text-indigo-500 mb-4 uppercase tracking-wide">
            {user.role}
        </p>
        {/* Biografía: Texto normal, color gris apagado para no quitar protagonismo */}
        <p className="text-base text-slate-600 leading-relaxed">
            {user.bio}
        </p>
        {/* Botón de acción */}
        <button className="mt-6 w-full bg-slate-900 text-white py-3 rounded-xl font-medium hover:bg-blue-500 transition-colors">
            Ver Portafolio
        </button>
        
        </div>

      </div>
   </main>
  )
}

export default UserProfile
