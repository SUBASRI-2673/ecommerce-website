import { Container, interfaces } from "inversify";
import { load } from "store";

const container = new Container({
    defaultScope: "Singleton"
});

load(container);

export function resolve<T>(identifier: interfaces.ServiceIdentifier<T>) {
    return container.get<T>(identifier);
}

export default container;
