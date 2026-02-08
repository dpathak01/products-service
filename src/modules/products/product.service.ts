import { ProductModel } from './product.model.js';
import { sanitize } from '../../utils/sanitize.js';
import type {
  ProductCreateInput,
  ProductUpdateInput
} from './product.types.js';

export class ProductService {
  static create(
    data: ProductCreateInput,
    userId: string
  ) {
    return ProductModel.create({
      ...data,
      name: sanitize(data.name),
      createdBy: userId
    });
  }

  static list() {
    return ProductModel.find().lean();
  }

  static get(id: string) {
    return ProductModel.findById(id).lean();
  }

  static update(
    id: string,
    data: ProductUpdateInput
  ) {
    return ProductModel.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true
    });
  }

  static remove(id: string) {
    return ProductModel.findByIdAndDelete(id);
  }
}
