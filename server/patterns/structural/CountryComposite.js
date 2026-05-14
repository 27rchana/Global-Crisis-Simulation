// Composite Pattern: hierarchical country/state/city impact composition.
export class GeoUnit {
  constructor(name) {
    this.name = name;
  }

  calculateImpact(baseValue) {
    return baseValue;
  }
}

export class CompositeGeoUnit extends GeoUnit {
  constructor(name) {
    super(name);
    this.children = [];
  }

  add(unit) {
    this.children.push(unit);
  }

  calculateImpact(baseValue) {
    const childImpact = this.children.reduce((acc, child) => acc + child.calculateImpact(baseValue), 0);
    return baseValue + childImpact * 0.02;
  }
}

export class Country extends CompositeGeoUnit {}
export class State extends CompositeGeoUnit {}
export class City extends GeoUnit {}
