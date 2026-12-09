import avatarClientes from '../../assets/figma/feedback/avatar-clientes.png'

/**
 * Recorte da foto de avatares (sprite com várias pessoas).
 * Valores em porcentagem do quadrado de 100px, tirados do Figma.
 */
export interface AvatarCrop {
  width: number
  height: number
  left: number
  top: number
}

export interface Testimonial {
  id: number
  name: string
  role: string
  quote: string[]
  avatar: AvatarCrop
  featured?: boolean
}

export const avatarImage = avatarClientes

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Carlos Mendes',
    role: 'Carlos Mendes',
    quote: [
      '“A Onity trouxe mais segurança e praticidade para o nosso hotel.',
      'O sistema é confiável e o suporte sempre muito atencioso.”',
    ],
    avatar: { width: 375.5, height: 228.45, left: -31.52, top: -9.73 },
  },
  {
    id: 2,
    name: 'Juliana Prado',
    role: 'Rede Executive',
    quote: [
      '“Sistema extremamente confiável e fácil de usar. Melhorou nossa operação desde o primeiro dia.',
      'Sistema extremamente confiável e fácil de usar. Melhorou nossa operação desde o primeiro dia.”',
    ],
    avatar: { width: 377.55, height: 228.45, left: -148.2, top: -10.14 },
    featured: true,
  },
  {
    id: 3,
    name: 'Carlos Mendes',
    role: 'Grupo Platinum',
    quote: [
      '“A melhor solução que encontramos para gestão de acesso. Simples, moderna e eficiente.”',
    ],
    avatar: { width: 375.39, height: 229.1, left: -146.07, top: -120.2 },
  },
]
