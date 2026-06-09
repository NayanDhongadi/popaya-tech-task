import { Container } from "inversify";
import { UserService } from "./src/services/user.service";

import { LeadRepository } from "./src/repositories/lead.repository";
import { LeadService } from "./src/services/lead.service";

import "./src/controllers/user.controller";
import "./src/controllers/lead.controller";

const container = new Container();


container.bind<UserService>(UserService).toSelf().inSingletonScope();
container.bind<LeadRepository>(LeadRepository).to(LeadRepository).inSingletonScope();
container.bind<LeadService>(LeadService).to(LeadService).inSingletonScope();

export default container;