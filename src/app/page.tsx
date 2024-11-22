"use client"
import { useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import ItemsComponent from './component/items';
import { getFCMToken } from './Firebase';

function Principal() {
  const { data: session } = useSession();
  const router = useRouter();

  useEffect(() => {
    // Si el usuario está autenticado, redirigir a /Home
    if (session?.user) {
      router.replace('/Home');
    }
  }, [session, router]);

  useEffect(() => {
    // Solicitar permiso y obtener el token
    getFCMToken((token) => {
      console.log('FCM Token:', token);

    });
  }, []);

  return (
    <div className="h-screen w-full overflow-auto" style={{backgroundImage: `url('/img/login.jpg')`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat'}}>
      <ItemsComponent />
    </div>
  );
}

export default Principal;

