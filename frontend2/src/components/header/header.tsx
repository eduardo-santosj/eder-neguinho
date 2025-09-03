'use client';
import Image from 'next/image';

import { NavigationMenu, NavigationMenuItem, NavigationMenuList } from '@/components/ui/navigation-menu';


import { LinkMenu } from './componets/linkMenu';

export const Header = () => {
  return (
    <div className="h-[72px] w-screen fixed top-0 z-30 flex border-b ">
      <NavigationMenu className="flex justify-between w-full max-w-full sm:mx-4 mx-6">
        <div className="brand relative mr-6 h-[70px] w-[175px]">
        <Image
          className="object-contain"
          src={'/images/brand.png'}
          alt="Logo suprema"
          fill
          priority
          quality={100}
        />
      </div>
      <NavigationMenuList>
        <NavigationMenuItem className="flex gap-6">
          <LinkMenu hrefPage="/alunos" titleLinkPage="Alunos" />
          <LinkMenu hrefPage="/turmas" titleLinkPage="Turmas" />
          <LinkMenu hrefPage="/presencas" titleLinkPage="Presenças" />

        </NavigationMenuItem>
      </NavigationMenuList>
      </NavigationMenu>
    </div>
  );
};
