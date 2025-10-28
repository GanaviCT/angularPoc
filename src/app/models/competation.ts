export class Competation {
    competitionId: number;
    title: string;
    description: string;
    startDate: Date;
    endDate: Date;
    status: string;

    constructor(id: number, title: string, description: string, startDate: Date, endDate: Date, status: string) {
        this.competitionId = 0;
        this.title = title;
        this.description = description;
        this.startDate = startDate;
        this.endDate = endDate;
        this.status = status;
    }
}