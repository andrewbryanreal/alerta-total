# Alerta Total

Sistema de monitoramento de busca e apreensão em alienação fiduciária (Facilita Ltda).

O cliente cadastra o veículo (placa + CPF do titular) e recebe alertas em linguagem
simples sobre o andamento do caso: processo aberto, mandado expedido, oficial foi ao
endereço, veículo localizado — com o termômetro de localização e ponte para a
negociação de quitação com a Facilita.

## Estado atual

- Front completo navegável (design aprovado, caso real mascarado na maquete).
- Arquitetura v2: getByte faz a descoberta por CPF; Vigilant monitora o tribunal
  localizado; no Sul, a getByte monitora em cadência adaptativa.
- Gravame e dados do veículo: API da Regulariza (contrato de cessão, R$ 0,00/consulta),
  getByte de reserva (gravame R$ 2,90).
- Alertas: WhatsApp oficial da Meta (Cloud API), só quando o caso andar + resumo mensal.

## Estrutura

- `index.html` — front completo (arquivo único, mobile-first).
- `privacidade/` e `termos/` — páginas legais (necessárias para Meta/WhatsApp).
- `icon.webp` — ícone do produto.

## Publicação

GitHub Pages a partir da branch `main`. Domínio principal: `alertatotal.app`
(arquivo CNAME entra só depois que o DNS estiver propagado).
