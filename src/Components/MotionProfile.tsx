
import { motion } from 'framer-motion'; // 1. Importamos la magia

interface ProfileProps {
  name: string;
  role: string;
  bio: string;
}

function MotionProfile() {
  const user: ProfileProps = {
    name: "Victor Hernández",
    role: "Desarrollador Full Stack",
    bio: "Aprendiendo React y Tailwind CSS para crear interfaces modernas.  ¡Buscando nuevos desafíos!"
  };

  return (
    <main className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-50 via-slate-100 to-slate-200 p-4 flex items-center justify-center font-sans">
      
      {/* 2. LA TARJETA CON EFECTO ENTRADA (BOUNCE)
          initial: Estado antes de aparecer (fuera de pantalla y transparente)
          animate: Estado final (su posición original)
          transition: Cómo ocurre el movimiento (tipo spring para el rebote)
      */}
      <motion.div 
        initial={{ opacity: 0, y: 100 }} // Más abajo
        animate={{ opacity: 1, y: 0 }}
        transition={{ 
            type: "spring", 
            stiffness: 300, 
            damping: 15,
            delay: 0.5 
        }}
        className="w-full max-w-md bg-white/70 backdrop-blur-lg rounded-3xl shadow-xl border border-white/20 overflow-hidden"
      >
        <div className="h-28 bg-gradient-to-r from-violet-600 to-indigo-600"></div>

        <div className="p-8 flex flex-col items-center text-center">
          
          {/* Imagen con pequeña escala al cargar */}
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: "spring" }}
            className="w-24 h-24 bg-gradient-to-tr from-violet-100 to-indigo-100 rounded-full flex items-center justify-center -mt-20 mb-5 border-8 border-white shadow-lg"
          >
            <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center text-white font-bold text-2xl">
                VH
            </div>
          </motion.div>

          <h2 className="text-3xl font-extrabold text-slate-950 mb-1.5 tracking-tighter">{user.name}</h2>
          <p className="text-sm font-bold text-indigo-600 mb-5 uppercase tracking-widest p-1 px-3 bg-indigo-50 rounded-full">{user.role}</p>
          <p className="text-slate-700 leading-relaxed">{user.bio}</p>
          
          {/* 3. BOTÓN CON PULSO INFINITO
              animate: Cambiamos la escala y la sombra continuamente.
              transition: repeat Infinity hace que no pare nunca.
          */}
          <motion.button 
            animate={{ 
                scale: [1, 1.03, 1],
                boxShadow: [
                    "0px 4px 10px rgba(0,0,0,0.1)", 
                    "0px 10px 20px rgba(79,70,229,0.3)", 
                    "0px 4px 10px rgba(0,0,0,0.1)"
                ]
            }}
            transition={{ 
                duration: 2, 
                repeat: Infinity, 
                ease: "easeInOut" 
            }}
            whileHover={{ scale: 1.1 }} // Efecto extra al pasar el ratón
            whileTap={{ scale: 0.95 }}   // Efecto al hacer clic
            className="mt-8 w-full bg-slate-950 text-white py-4 rounded-2xl font-bold transition-colors hover:bg-indigo-600"
          >
            Ver Portafolio
          </motion.button>
          
        </div>
      </motion.div>
    </main>
  );
}

export default MotionProfile;