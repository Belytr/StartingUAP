export { default } from "next-auth/middleware"

export const config = { matcher: ["/Home", "/Dni", "/Medico", "/Secundario","/Dnibis", "/Medicobis", "/Secundariobis", "/Estado"] }
// /src/middleware.tsx "/Dni", 
// import { NextApiRequest, NextApiResponse } from 'next';
// import { getSession } from 'next-auth/react';

// export default async function authMiddleware(req: NextApiRequest, res: NextApiResponse) {
//     const session = await getSession({ req });
  
//     if (!session) {
//       return res.status(401).end(); // En Next.js, usa res.status().end() para enviar una respuesta 401
//     }
  

//   // Si el usuario está autenticado, puedes realizar otras acciones si es necesario

//   // Continuar con la siguiente acción (puede ser el manejador de la página de Next.js)
// }
