import { EntityManager } from 'typeorm'

export abstract class BaseService {
  protected static manager: EntityManager

  static setManager(manager: EntityManager) {
    this.manager = manager
  }
}

