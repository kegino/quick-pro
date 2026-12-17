export interface FaqItem {
  q: string;
  a: string;
}

export const HOME_FAQ: FaqItem[] = [
  {
    "q": "Qual a diferença do Quick Pro para players comuns?",
    "a": "O Quick Pro foi estruturado para quem busca recursos avançados: suporte a H265, múltiplos protocolos (M3U, MAG, HLS, MPEGTS e RTMP), guia EPG completo e controle de categorias."
  },
  {
    "q": "Posso fazer um teste grátis de 4 horas no Quick Pro?",
    "a": "Sim. Enviamos um acesso temporário de 4 horas pelo WhatsApp, sem exigir cartão, para você validar qualidade 4K, áudio dublado/legendado e estabilidade."
  },
  {
    "q": "O Quick Pro é compatível com Smart TV, TV Box e receptor MAG?",
    "a": "Sim. Além de Smart TVs Samsung, LG e Android TV, o Quick Pro atende Fire TV Stick, TV Box, dispositivos móveis e receptores com suporte a portal MAG."
  },
  {
    "q": "Como configurar a lista no Quick Pro depois da compra?",
    "a": "Logo após a confirmação do pagamento você recebe as credenciais e o passo a passo exato no WhatsApp para inserir a URL ou código Xtream em poucos minutos."
  },
  {
    "q": "Consigo bloquear canais adultos ou organizar favoritos no Quick Pro?",
    "a": "Sim, o player permite definir senha parental para categorias +18 e fixar seus canais e filmes preferidos no topo da grade."
  },
  {
    "q": "Como funciona o suporte técnico do Quick Pro?",
    "a": "Atendimento humano todos os dias via WhatsApp para tirar dúvidas de rede, buffer, troca de aparelho e renovação de acesso."
  }
];

export const FULL_FAQ: FaqItem[] = [
  ...HOME_FAQ,
  ...[
  {
    "q": "Posso instalar o Quick Pro em mais de um aparelho?",
    "a": "Você pode instalar nos seus aparelhos e usar em até 2 telas simultâneas incluídas nos planos promocionais."
  },
  {
    "q": "Qual internet é recomendada para rodar 4K no Quick Pro?",
    "a": "Recomendamos a partir de 30 Mbps estáveis para transmissões 4K em H265 e 15 Mbps para Full HD/HD."
  }
]
];
