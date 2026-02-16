class Vehicle {
  status: "started" | "stopped" = "stopped";

  constructor(
    public make: string,
    public model: string,
    public wheels: number
  ) {}

  start(): void {
    this.status = "started";
  }

  stop(): void {
    this.status = "stopped";
  }
}

class Car extends Vehicle {
  constructor(make: string, model: string) {
    super(make, model, 4);
  }
}

class Motorcycle extends Vehicle {
  constructor(make: string, model: string) {
    super(make, model, 2);
  }
}

function printStatus(vehicle: Vehicle): void {
  if (vehicle.status === "started") {
    console.log("The vehicle is running.");
  } else {
    console.log("The vehicle is stopped.");
  }
}

const myHarley = new Motorcycle("Harley-Davidson", "Low Rider S");
myHarley.start();
printStatus(myHarley);

// ✅ Fixed method name
console.log(myHarley.make.toUpperCase());

const myBuick = new Car("Buick", "Regal");

// This works unless wheels is marked readonly
myBuick.wheels = myBuick.wheels - 1;
console.log(myBuick.wheels);

// ❌ This line should cause a TypeScript error
// Property 'mdl' does not exist on type 'Car'
// console.log(myBuick.mdl);
