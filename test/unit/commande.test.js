const { expect } = require("chai");
const sinon = require("sinon");
const { passerCommande } = require("../../src/commande");

describe("Commande – paiement simulé (stub)", () => {
  let lignes;
  let options;

  beforeEach(() => {
    lignes = [{ price: 250, quantity: 2 }];
    options = { ville: "Rabat", codes: ["RAMADAN20"] };
  });

  afterEach(() => {
    sinon.restore();
  });

  it("retourne PAYEE et débite le bon montant si le paiement est accepté", async () => {
    const paiementStub = {
      debiter: sinon.stub().resolves({ ok: true, id: "TX-123" }),
    };

    const resultat = await passerCommande(lignes, options, paiementStub);

    expect(resultat).to.deep.equal({
      statut: "PAYEE",
      total: 435,
      transaction: "TX-123",
    });
    expect(paiementStub.debiter.calledOnceWithExactly(435)).to.be.true;
  });

  it("retourne REFUSEE si le paiement est refusé", async () => {
    const paiementStub = {
      debiter: sinon.stub().resolves({ ok: false }),
    };

    const resultat = await passerCommande(lignes, options, paiementStub);

    expect(resultat).to.deep.equal({
      statut: "REFUSEE",
      total: 435,
    });
    expect(paiementStub.debiter.calledOnceWithExactly(435)).to.be.true;
  });
});