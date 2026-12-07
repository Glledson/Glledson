<div align="center">
  <img src="assets/header.svg" width="880" alt="Glledson Olliver — ISP Infrastructure, Linux, Monitoring, Automation">
</div>

<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=600&size=18&pause=1400&color=22D3EE&center=true&vCenter=true&width=700&lines=BGP+up+%C2%B7+DNS+answering+%C2%B7+NOC+on+watch;Linux+%C2%B7+Proxmox+%C2%B7+Zabbix+%C2%B7+Grafana;Observabilidade+antes+do+telefone+tocar" alt="BGP up · DNS answering · NOC on watch">

</div>

<div align="center">

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Glledson-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/gledsom-oliveira)
![Visitas](https://komarev.com/ghpvc/?username=Glledson&label=visitas&color=0e1830&style=flat-square)

</div>

<div align="center">
  <img src="assets/divider.svg" width="880" alt="">
</div>

## <samp>glledson@noc:~$ whoami</samp>

<table>
<tr>
<td width="64%" valign="top">

Trabalho com a infraestrutura que sustenta um provedor: os servidores que ninguém vê,
os gráficos que avisam antes do telefone tocar e os scripts que fazem o repetitivo
deixar de ser trabalho manual.

- 🖥️ **Servidores** — Linux (Debian), Proxmox, serviços de rede em produção
- 📊 **Monitoramento** — Zabbix e Grafana: templates, coletores SNMP/API, dashboards que respondem perguntas
- 🌐 **Rede** — BGP, DNS (autoritativo e recursivo), RPKI/ROV, NTP
- ⚙️ **Automação** — Python e Bash para provisionamento, coleta e diagnóstico

<sub>Gosto de ferramenta que **explica o que fez**: log legível, erro tipado, decisão documentada.</sub>

</td>
<td width="36%" align="center" valign="middle">

<img src="assets/radar.svg" width="210" alt="Radar do NOC">

</td>
</tr>
</table>

<details>
<summary><b>🇺🇸 Read in English</b></summary>

<br>

I work on the infrastructure that keeps an ISP running: the servers nobody sees, the
graphs that ring the alarm before the phone does, and the scripts that turn manual
repetition into a repeatable command.

- 🖥️ **Servers** — Linux (Debian), Proxmox, production network services
- 📊 **Monitoring** — Zabbix and Grafana: templates, SNMP/API collectors, dashboards that answer questions
- 🌐 **Network** — BGP, DNS (authoritative and recursive), RPKI/ROV, NTP
- ⚙️ **Automation** — Python and Bash for provisioning, collection and troubleshooting

<sub>I like tools that **explain what they did**: readable logs, typed errors, documented decisions.</sub>

</details>

---

## <samp>glledson@noc:~$ ls ~/projetos</samp>

| | Projeto | O que faz | Stack |
|:--:|---|---|---|
| 🗼 | **[ATALAIA](https://github.com/Glledson/ATALAIA)** | Torre de vigia do monitoramento: templates Zabbix, dashboards Grafana e coletores SNMP/API para OLTs e switches — tudo versionado, com nome e propósito. | ![Zabbix](https://img.shields.io/badge/Zabbix-D40000?style=flat-square&logo=zabbix&logoColor=white) ![Grafana](https://img.shields.io/badge/Grafana-F46800?style=flat-square&logo=grafana&logoColor=white) ![Python](https://img.shields.io/badge/-3776AB?style=flat-square&logo=python&logoColor=white) |
| 🔭 | **[OpenGlass](https://github.com/Glledson/OpenGlass)** | Looking glass no navegador e no terminal: `ping`, `traceroute` e BGP viram cartões legíveis, com a saída bruta a um clique. Cisco IOS-XE e Huawei VRP. | ![Python](https://img.shields.io/badge/-3776AB?style=flat-square&logo=python&logoColor=white) ![FastAPI](https://img.shields.io/badge/-009688?style=flat-square&logo=fastapi&logoColor=white) ![BGP](https://img.shields.io/badge/BGP-1f6feb?style=flat-square) |
| ⚙️ | **[Setup_Server](https://github.com/Glledson/Setup_Server)** | Um comando transforma um Debian 13 recém-instalado em servidor de ISP endurecido: SSH, Zabbix + Grafana, DNS, NTPsec, FTP e RPKI. | ![Debian](https://img.shields.io/badge/-A81D33?style=flat-square&logo=debian&logoColor=white) ![Bash](https://img.shields.io/badge/-4EAA25?style=flat-square&logo=gnu-bash&logoColor=white) ![RPKI](https://img.shields.io/badge/RPKI-2F80ED?style=flat-square) |

<sub>🇺🇸 *ATALAIA:* monitoring watchtower — Zabbix templates, Grafana dashboards and SNMP/API collectors. *OpenGlass:* looking glass in the browser and terminal for Cisco IOS-XE and Huawei VRP. *Setup_Server:* one command to provision a hardened, monitored Debian 13 ISP server.</sub>

---

## <samp>glledson@noc:~$ cat stack.conf</samp>

<div align="center">

**Sistemas**
![Linux](https://img.shields.io/badge/Linux-333333?style=flat-square&logo=linux&logoColor=white)
![Debian](https://img.shields.io/badge/Debian-A81D33?style=flat-square&logo=debian&logoColor=white)
![Proxmox](https://img.shields.io/badge/Proxmox-E57000?style=flat-square&logo=proxmox&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)

**Rede**
![BGP](https://img.shields.io/badge/BGP%20%C2%B7%20FRR-1f6feb?style=flat-square)
![BIND9](https://img.shields.io/badge/BIND9-DNS%20autoritativo-1f6feb?style=flat-square)
![Unbound](https://img.shields.io/badge/Unbound-DNS%20recursivo-1f6feb?style=flat-square)
![RPKI](https://img.shields.io/badge/RPKI-Routinator%20%C2%B7%20Krill-2F80ED?style=flat-square)
![NTPsec](https://img.shields.io/badge/NTPsec-1f6feb?style=flat-square)

**Monitoramento**
![Zabbix](https://img.shields.io/badge/Zabbix-D40000?style=flat-square&logo=zabbix&logoColor=white)
![Grafana](https://img.shields.io/badge/Grafana-F46800?style=flat-square&logo=grafana&logoColor=white)
![SNMP](https://img.shields.io/badge/SNMP-coletores-4EAA25?style=flat-square)

**Código**
![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)
![Bash](https://img.shields.io/badge/Bash-4EAA25?style=flat-square&logo=gnu-bash&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white)
![Git](https://img.shields.io/badge/Git-F05032?style=flat-square&logo=git&logoColor=white)

</div>

---

## <samp>glledson@noc:~$ monitor --live</samp>

<div align="center">

<img height="165" src="https://github-readme-stats.vercel.app/api?username=Glledson&show_icons=true&hide_border=true&include_all_commits=true&rank_icon=github&bg_color=0B1120&title_color=22D3EE&icon_color=A3E635&text_color=94A3B8" alt="Estatísticas do GitHub">
<img height="165" src="https://streak-stats.demolab.com?user=Glledson&hide_border=true&background=0B1120&ring=22D3EE&fire=A3E635&currStreakNum=34D399&sideNums=94A3B8&currStreakLabel=22D3EE&sideLabels=94A3B8&dates=4A6A90" alt="Sequência de contribuições">

<img src="assets/ekg.svg" width="880" alt="Sinal de monitoramento">

</div>

## <samp>glledson@noc:~$ tail -f contribuicoes.log</samp>

<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Glledson/Glledson/output/snake-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/Glledson/Glledson/output/snake.svg">
  <img src="https://raw.githubusercontent.com/Glledson/Glledson/output/snake.svg" alt="Animação das contribuições">
</picture>

</div>

---

<div align="center">
  <img src="assets/divider.svg" width="880" alt="">
</div>

<div align="center">

[![LinkedIn](https://img.shields.io/badge/Vamos_conversar-LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/gledsom-oliveira)

<sub>*Feito para quem prefere saber antes de o telefone tocar.* ☎️→🔕</sub>

</div>
