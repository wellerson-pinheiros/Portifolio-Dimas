/**
 * Contato usado pelos botões da página de Serviços.
 * TODO: preencher com o número real da DIMAS (só dígitos, com DDI e DDD, ex.: '5511999999999').
 * Enquanto estiver vazio, os botões de WhatsApp levam ao formulário de contato da home.
 */
export const WHATSAPP_NUMERO = ''

export const WHATSAPP_MENSAGEM = 'Olá! Vim pelo site da DIMAS e gostaria de falar com um especialista.'

export const linkWhatsapp = WHATSAPP_NUMERO
  ? `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(WHATSAPP_MENSAGEM)}`
  : null

export const LINK_FORMULARIO = '/#contato'
