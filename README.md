# Monitor Agent Server

## Visão Geral

O **Monitor Agent Server** é um serviço desenvolvido para automatizar o monitoramento dos painéis de atendimento utilizados nas recepções do Hospital Adventista.

O projeto elimina a necessidade de rondas periódicas para verificar se os painéis estão funcionando corretamente, permitindo que a equipe de DTI seja notificada rapidamente quando um dispositivo apresentar problemas.

O sistema é composto por um **servidor central** e por um **agente instalado em cada computador** que executa um painel de atendimento.

---

# Objetivos

* Automatizar o monitoramento dos painéis de recepção.
* Identificar computadores desligados.
* Detectar perda de comunicação com o servidor.
* Verificar se o painel continua ativo.
* Detectar possíveis travamentos da aplicação.
* Disponibilizar um dashboard para acompanhamento em tempo real.
* Reduzir o tempo gasto pela equipe de DTI em rondas manuais.
* Agilizar a identificação e resolução de incidentes.

---

# Problema

Atualmente, a equipe de DTI precisa realizar verificações periódicas para confirmar se os painéis das recepções continuam funcionando.

Quando um painel trava ou o computador é desligado, normalmente o problema só é percebido após a reclamação dos usuários, aumentando o tempo de indisponibilidade do serviço.

Este projeto busca tornar esse processo totalmente automatizado.

---

# Solução

Cada computador executará um **Monitor Agent**, responsável por coletar informações do sistema operacional e enviar periodicamente um **Heartbeat** para o servidor.

O servidor recebe essas informações, mantém o estado atualizado de todos os computadores e disponibiliza essas informações para um dashboard em tempo real.

Caso um agente deixe de enviar Heartbeats dentro do intervalo esperado, o computador será marcado como **Offline**.

---

# Arquitetura

```text
+-------------------------+
| Dashboard de Monitoramento |
+------------+------------+
             |
             | WebSocket
             |
+------------v------------+
|   Monitor Server        |
|-------------------------|
| Express                 |
| Socket.IO               |
| Heartbeat Manager       |
| Dashboard Service       |
+------------+------------+
             ^
             |
             | Heartbeat
             |
+------------+------------+
| Monitor Agent           |
|-------------------------|
| Node.js                 |
| Coleta informações      |
| CPU                     |
| Memória                 |
| Sistema                 |
| Painel                  |
+-------------------------+
```

---

# Funcionamento

1. O Monitor Agent é iniciado junto com o Windows.
2. O agente coleta informações do computador.
3. As informações são enviadas periodicamente ao servidor.
4. O servidor atualiza o estado do equipamento.
5. O dashboard recebe as alterações em tempo real.
6. Caso o agente pare de responder, o servidor marca o computador como Offline.

---

# Tecnologias

* Node.js
* Express
* Socket.IO
* JavaScript
* WebSocket

---

# Estrutura do Projeto

```text
monitor-server/

src/
│
├── config/
├── controllers/
├── dashboard/
├── heartbeat/
├── middlewares/
├── models/
├── routes/
├── services/
├── utils/
└── websocket/

storage/
logs/

public/

tests/

server.js
package.json
README.md
```

---

# Fluxo do Heartbeat

```text
Monitor Agent
      │
      │ Heartbeat
      ▼
Monitor Server
      │
      ▼
Heartbeat Service
      │
      ▼
Dashboard Service
      │
      ▼
WebSocket
      │
      ▼
Dashboard
```

---

# Funcionalidades Planejadas

* Monitoramento em tempo real.
* Dashboard Web.
* Status Online e Offline.
* Tempo desde o último Heartbeat.
* Identificação do computador.
* Nome da máquina.
* Endereço IP.
* Sistema Operacional.
* Tempo de atividade (Uptime).
* Uso de CPU.
* Uso de Memória.
* Espaço em Disco.
* Registro de eventos.
* Histórico de indisponibilidade.
* Alertas automáticos.
* Filtros por setor.
* Pesquisa por computador.
* Indicadores de saúde dos equipamentos.

---

# Benefícios

* Elimina rondas manuais.
* Reduz o tempo de resposta da equipe de DTI.
* Identifica falhas antes que sejam reportadas pelos usuários.
* Centraliza o monitoramento dos painéis.
* Aumenta a disponibilidade dos serviços de atendimento.
* Fornece uma visão em tempo real da infraestrutura.

---

# Futuras Evoluções

* Persistência em banco de dados.
* Histórico de Heartbeats.
* Dashboard com gráficos.
* Notificações por e-mail.
* Integração com Microsoft Teams.
* Integração com WhatsApp.
* Monitoramento de impressoras.
* Monitoramento de serviços do Windows.
* Monitoramento de aplicações críticas.
* API para integração com outros sistemas.

---

# Licença

Projeto desenvolvido para estudos, pesquisa e automação de processos internos da equipe de DTI, com foco na melhoria do monitoramento dos painéis de atendimento e na redução do tempo de resposta a incidentes.
