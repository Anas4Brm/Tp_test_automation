const { expect } = require("chai");
const { verifierQuantite, calculerTotal } = require("../../src/panier");

describe("Panier – verifierQuantite", () => {
  const stock = 12;

  it("TC01 : refuse une quantité de 0 (limite basse invalide)", () => {
    expect(() => verifierQuantite(0, stock)).to.throw(RangeError);
  });

  it("TC02 : accepte une quantité de 1 (limite basse valide)", () => {
    expect(() => verifierQuantite(1, stock)).to.not.throw();
  });

  it("TC03 : accepte une quantité de 12 (limite haute valide)", () => {
    expect(() => verifierQuantite(12, stock)).to.not.throw();
  });

  it("TC04 : refuse une quantité de 13 (stock insuffisant)", () => {
    expect(() => verifierQuantite(13, stock)).to.throw(RangeError, /Stock insuffisant/);
  });
});

describe("Panier – calculerTotal", () => {
  let deuxTajines;

  beforeEach(() => {
    deuxTajines = [{ price: 250, quantity: 2 }];
  });

  it("applique RAMADAN20 (−20 %)", () => {
    const total = calculerTotal(deuxTajines, { ville: "Rabat", codes: ["RAMADAN20"] });
    expect(total).to.equal(435);
  });

  it("TC05 : applique la livraison payante sous 1 000 MAD", () => {
    const total = calculerTotal(deuxTajines, { ville: "Rabat" });
    expect(total).to.equal(535);
  });

  it("TC06 : offre la livraison dès 1 000 MAD", () => {
    const quatreTajines = [{ price: 250, quantity: 4 }];
    const total = calculerTotal(quatreTajines, { ville: "Rabat" });
    expect(total).to.equal(1000);
  });
  it("TC07 : n'applique RAMADAN20 qu'une seule fois même saisi deux fois", () => {
  const total = calculerTotal(deuxTajines, {
    ville: "Rabat",
    codes: ["RAMADAN20", "RAMADAN20"],
  });
  expect(total).to.equal(435);
});
});