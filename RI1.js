const personagens = [
  {
    nome: "Steve",
    codinome: "captao america",
    armaPrincipal: "escudo",
    armaSecundaria: "",
    velocidade: 60,   
    forca: 70,        
    resistencia: 75,  
    descricao: function () {
      return "nome: " + this.nome + ", codinome: " + this.codinome +
             ", armaPrincipal: " + this.armaPrincipal + ", armaSecundaria: " + this.armaSecundaria +
             ", velocidade: " + this.velocidade + ", forca: " + this.forca +
             ", resistencia: " + this.resistencia;
    }
  },
  {
    nome: "jarvis",
    codinome: "Jarvis",
    armaPrincipal: "IA",
    armaSecundaria: "internet",
    velocidade: 0,    
    forca: 0,
    resistencia: 100,
    descricao: function () {
      return "nome: " + this.nome + ", codinome: " + this.codinome +
             ", armaPrincipal: " + this.armaPrincipal + ", armaSecundaria: " + this.armaSecundaria +
             ", velocidade: " + this.velocidade + ", forca: " + this.forca +
             ", resistencia: " + this.resistencia;
    }
  },
  {
    nome: "thor",
    codinome: "thor",
    armaPrincipal: "martelo",
    armaSecundaria: "raio",
    velocidade: 80,   
    forca: 100,       
    resistencia: 100, 
    descricao: function () {
      return "nome: " + this.nome + ", codinome: " + this.codinome +
             ", armaPrincipal: " + this.armaPrincipal + ", armaSecundaria: " + this.armaSecundaria +
             ", velocidade: " + this.velocidade + ", forca: " + this.forca +
             ", resistencia: " + this.resistencia;
    }
  },
  {
    nome: "visao",
    codinome: "visao",
    armaPrincipal: "joia",
    armaSecundaria: "",
    velocidade: 70,   
    forca: 85,        
    resistencia: 90,  
    descricao: function () {
      return "nome: " + this.nome + ", codinome: " + this.codinome +
             ", armaPrincipal: " + this.armaPrincipal + ", armaSecundaria: " + this.armaSecundaria +
             ", velocidade: " + this.velocidade + ", forca: " + this.forca +
             ", resistencia: " + this.resistencia;
    }
  },
  {
    nome: "peter",
    codinome: "miranha",
    armaPrincipal: "teia",
    armaSecundaria: "punho",
    velocidade: 85,   
    forca: 55,        
    resistencia: 60,  
    descricao: function () {
      return "nome: " + this.nome + ", codinome: " + this.codinome +
             ", armaPrincipal: " + this.armaPrincipal + ", armaSecundaria: " + this.armaSecundaria +
             ", velocidade: " + this.velocidade + ", forca: " + this.forca +
             ", resistencia: " + this.resistencia;
    }
  },
  {
    nome: "megamente",
    codinome: "megamente",
    armaPrincipal: "inteligencia",
    armaSecundaria: "",
    velocidade: 20,
    forca: 10,
    resistencia: 20,
    descricao: function () {
      return "nome: " + this.nome + ", codinome: " + this.codinome +
             ", armaPrincipal: " + this.armaPrincipal + ", armaSecundaria: " + this.armaSecundaria +
             ", velocidade: " + this.velocidade + ", forca: " + this.forca +
             ", resistencia: " + this.resistencia;
    }
  },
  {
    nome: "pietro maxnoff",
    codinome: "mercurio",
    armaPrincipal: "velocidade",
    armaSecundaria: "",
    velocidade: 100, 
    forca: 40,
    resistencia: 40, 
    descricao: function () {
      return "nome: " + this.nome + ", codinome: " + this.codinome +
             ", armaPrincipal: " + this.armaPrincipal + ", armaSecundaria: " + this.armaSecundaria +
             ", velocidade: " + this.velocidade + ", forca: " + this.forca +
             ", resistencia: " + this.resistencia;
    }
  },
  {
    nome: "evan deniels",
    codinome: "spike",
    armaPrincipal: "ossos",
    armaSecundaria: "skate",
    velocidade: 40,
    forca: 45,
    resistencia: 50,
    descricao: function () {
      return "nome: " + this.nome + ", codinome: " + this.codinome +
             ", armaPrincipal: " + this.armaPrincipal + ", armaSecundaria: " + this.armaSecundaria +
             ", velocidade: " + this.velocidade + ", forca: " + this.forca +
             ", resistencia: " + this.resistencia;
    }
  },
  {
    nome: "frank castle",
    codinome: "justiceiro",
    armaPrincipal: "arma de fogo",
    armaSecundaria: "arma branca",
    velocidade: 30,
    forca: 30,
    resistencia: 40,  
    descricao: function () {
      return "nome: " + this.nome + ", codinome: " + this.codinome +
             ", armaPrincipal: " + this.armaPrincipal + ", armaSecundaria: " + this.armaSecundaria +
             ", velocidade: " + this.velocidade + ", forca: " + this.forca +
             ", resistencia: " + this.resistencia;
    }
  },
  {
    nome: "thanos",
    codinome: "thanos",
    armaPrincipal: "espada",
    armaSecundaria: "punho",
    velocidade: 70,
    forca: 100,       
    resistencia: 100, 
    descricao: function () {
      return "nome: " + this.nome + ", codinome: " + this.codinome +
             ", armaPrincipal: " + this.armaPrincipal + ", armaSecundaria: " + this.armaSecundaria +
             ", velocidade: " + this.velocidade + ", forca: " + this.forca +
             ", resistencia: " + this.resistencia;
    }
  }
];
vel = 0
forc = 0
res = 0
indice = 0
/*for(var x = 0; x != personagens.length; x += 1){
    console.log(personagens[indice].nome +" VS "+personagens[x].nome)
    ganha = 0
    if(personagens[x].forca <= forc){
        ganha += 1
    }
    if(personagens[x].velocidade <= vel){
        ganha += 1
    }
    if(personagens[x].resistencia <= res){
        ganha += 1
    }
    if(ganha < 2){
        indice = x
        forc = personagens[x].forca
        vel = personagens[x].velocidade
        res = personagens[x].resistencia
    }
    console.log("Ganhador: " + personagens[indice].descricao())
}*/
for(var x = 0; x != personagens.length; x += 1){
  for(var i = 0; i != personagens.length; i += 1){
    ganha = 0
    if(personagens[x].forca <= personagens[i].forca){
        ganha += 1
    }
    if(personagens[x].velocidade <= personagens[i].velocidade){
        ganha += 1
    }
    if(personagens[x].resistencia <= personagens[i].resistencia){
        ganha += 1
    }
    if(ganha < 2){
      console.log("Ganhadore: "+personagens[x].descricao())
    }else{
      console.log("Ganhadora: "+personagens[i].descricao())
    }
}
}
