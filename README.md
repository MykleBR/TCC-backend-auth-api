📘 Documentação — auth-api

🧭 Objetivo
A auth-api é o núcleo de autenticação, controle de acesso e estrutura de empresas/escolas. Ela gerencia usuários, convites, permissões, vínculos com instituições e confirmações de e-mail.

🧱 Entidades Principais

🔹 User
Representa uma conta de acesso ao sistema.

| Campo       | Tipo                   | Descrição                                            |
| ----------- | ---------------------- | ---------------------------------------------------- |
| id          | UUID                   | Identificador único                                  |
| username    | string                 | Nome de usuário                                      |
| password    | string (criptografado) | Senha de acesso                                      |
| email       | string                 | E-mail principal                                     |
| status      | enum                   | PD (pendente), AC (ativo), BK (bloqueado)            |
| roles       | string\[]              | admin, service, etc.                                 |
| person\_id  | UUID                   | Link com pessoa (aluno, pai, funcionário) (core-api) |
| google\_id  | string                 | ID externo para login social                         |
| created\_at | timestamp              | Registro de criação                                  |
| deleted\_at | timestamp              | Registro de exclusão lógica                          |

🔹 UserCompany
Relaciona o user com uma company (escola/empresa).

| Campo       | Tipo    | Descrição                      |
| ----------- | ------- | ------------------------------ |
| id          | UUID    | Identificador                  |
| id\_user    | UUID    | Referência ao User             |
| id\_company | UUID    | Referência à Company           |
| status      | enum    | PD, AC, BK                     |
| accepted    | boolean | Indica se o convite foi aceito |

✅ Suporta múltiplos vínculos de um usuário com diferentes empresas.

🔹 Company
Representa uma instituição (escola ou empresa).

| Campo               | Tipo   | Descrição                   |
| ------------------- | ------ | --------------------------- |
| id                  | UUID   | Identificador único         |
| cnpj                | string | CNPJ da empresa             |
| fantasy\_name       | string | Nome fantasia               |
| social\_reason      | string | Razão social                |
| state\_registration | string | Inscrição estadual          |
| address\_id         | UUID   | FK para tabela address      |
| phone, email        | string | Contato                     |
| responsible\_id     | UUID   | Usuário responsável (admin) |

🔹 Group
Grupo de permissões. Pode ser compartilhado entre usuários.

| Campo       | Tipo   | Descrição                |
| ----------- | ------ | ------------------------ |
| id          | UUID   | Identificador único      |
| name        | string | Nome do grupo            |
| id\_company | UUID   | Referência à empresa     |
| main        | bool   | Grupo principal (padrão) |
| id\_user    | UUID   | Dono do grupo (opcional) |

**Relacionamentos:**

* Group ↔ Permission (via GroupPermission)
* Group ↔ User (via UserGroup)

🔹 Permission
Permissões configuráveis para menus, telas, relatórios, operações etc.

| Campo | Tipo   | Descrição                        |
| ----- | ------ | -------------------------------- |
| id    | UUID   | Identificador único              |
| key   | string | Chave única (ex: student.create) |
| mode  | enum   | admin, company, service (escopo) |
| type  | enum   | GRP, SCR, OPR, REP               |

Enums binários definidos via `PermissionsBin`:

* scr\_CREATE, scr\_READ, opr\_EXECUTE, rep\_PRINT, etc.

🔹 GroupPermission
Relação entre grupos e permissões.

| Campo             | Tipo | Descrição               |
| ----------------- | ---- | ----------------------- |
| id\_group         | UUID | Referência ao grupo     |
| id\_permission    | UUID | Referência à permissão  |
| permission\_level | int  | Valor binário (bitwise) |

🔹 UserGroup
Tabela de junção entre usuários e grupos.

| Campo     | Tipo | Descrição             |
| --------- | ---- | --------------------- |
| id\_user  | UUID | Referência ao usuário |
| id\_group | UUID | Referência ao grupo   |

🔹 Menu
Estrutura usada para montar os menus visíveis com base em permissões.

| Campo             | Tipo    | Descrição                        |
| ----------------- | ------- | -------------------------------- |
| id                | UUID    | ID único                         |
| id\_parent        | UUID    | ID do menu pai (para hierarquia) |
| sequence          | int     | Ordem de exibição                |
| mode              | string  | Escopo (admin, company, etc.)    |
| title, icon       | string  | Informações visuais              |
| permission\_key   | string  | Chave da permissão vinculada     |
| permission\_value | int     | Valor necessário (bitwise)       |
| category          | boolean | Se é uma categoria de menu       |

🔹 EmailConfirmation
Controla os fluxos de confirmação e recuperação de e-mail.

| Campo  | Tipo   | Descrição              |
| ------ | ------ | ---------------------- |
| id     | UUID   | Identificador          |
| cpf    | string | CPF do usuário         |
| email  | string | E-mail de verificação  |
| code   | string | Código enviado         |
| status | enum   | PENDING, ACCEPTED      |
| type   | enum   | confirmation, recovery |

🔗 Relacionamentos entre entidades

| Origem             | Tipo | Destino               |
| ------------------ | ---- | --------------------- |
| User               | →    | person\_id (core-api) |
| User ↔ Group       | N\:N | via user\_group       |
| Group ↔ Permission | N\:N | via group\_permission |
| User ↔ Company     | N\:N | via user\_company     |

💡 Observações de Arquitetura

* Separação clara entre autenticação e perfis de pessoas
* Multiempresa suportado via UserCompany
* ACL baseada em grupos e permissões binárias
* Menus dinâmicos controlados por permissões
* Permissões extensíveis com bitmask e escopo (mode)
* Autenticação pode ser tradicional ou via Google
