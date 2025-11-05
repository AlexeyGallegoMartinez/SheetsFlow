import Image from 'next/image'
import LogoImg from '@/images/logos/icon.png'
export function Logo() {
  return (
    <div className="flex items-center justify-center gap-2">
      <p className="flex items-center text-xl text-indigo-600">
        SheetsFl
        <span>
          {' '}
          <Image alt="Logo" src={LogoImg} height={20} width={20} />
        </span>
        w
      </p>
    </div>
  )
}
