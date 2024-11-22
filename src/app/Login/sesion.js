"use client"

import Link from 'next/link';
import { signIn, useSession, signOut } from 'next-auth/react';
import Image from 'next/image';
function Navbar() {
    const { data: session } = useSession()
    console.log(session)
    return (
        <nav className='bg-[#003c71] flex justify-between pt-3 pb-3 pl-3 text-white'>
            <Link href="/Home" >
                <Image src="/img/uap.png" width={60} height={30} alt="DNI Frente" className='mt-1'/>
            </Link>
            
            {session?.user ? (
                
                <div className='flex gap-x 2 items-center'>
                    
                    <p className='px-2'>{session.user.name} </p>
                    <button onClick={async () => await signOut({callbackUrl: "/",}) } className='bg-[#d4d4d4] px-2 py-1 text-[#003c71] mr-2 '>
                        Sign Out
                    </button>
                </div>
            ) : (
                <button
                onClick={() => signIn('yourAuthProvider', { callbackUrl: '/Home' })}
                className=' bg-[#d4d4d4] px-2 py-1 text-[#003c71] mr-2 ' 
            >
                StartingUAP
            </button>
            )}

        </nav>
    )
}
export default Navbar