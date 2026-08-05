import { DataService } from "./dataService.js";
import { StatsEngine } from "./statsEngine.js";

const service = new DataService();
const statsEngine = new StatsEngine();

const ideas = await service.loadIdeas();

const stats = statsEngine.calculate(ideas);

console.log(stats);
console.table(stats.teamLeadDistribution);