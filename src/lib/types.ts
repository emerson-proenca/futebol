export enum Membership {
	Avulso = 'Avulso',
	Convidado = 'Convidado',
	Mensalista = 'Mensalista'
}

export enum Position {
	Goleiro = 'Goleiro',
	Lateral = 'Lateral',
	Zagueiro = 'Zagueiro',
	Volante = 'Volante',
	Meia = 'Meia',
	Atacante = 'Atacante'
}

export interface Player {
	id: string;
	shirt: number;
	name: string;
	membership: Membership;
	position: Position;
}
