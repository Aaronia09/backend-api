import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './entities/product.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private productRepository: Repository<Product>,
  ) {}

  // Récupère tous les produits
  async findAll(): Promise<Product[]> {
    return this.productRepository.find({ relations: ['owner'] });
  }

  // Récupère un produit par ID
  async findOne(id: string): Promise<Product> {
    const product = await this.productRepository.findOne({
      where: { id },
      relations: ['owner'],
    });
    if (!product) throw new NotFoundException('Produit non trouvé');
    return product;
  }

  // Crée un produit (uniquement connecté)
  async create(createDto: CreateProductDto, ownerId: string): Promise<Product> {
    const product = this.productRepository.create({
      ...createDto,
      ownerId,
    });
    return this.productRepository.save(product);
  }

  // Met à jour un produit (seulement le propriétaire)
  async update(
    id: string,
    updateDto: UpdateProductDto,
    ownerId: string,
  ): Promise<Product> {
    const product = await this.findOne(id);
    if (product.ownerId !== ownerId) {
      throw new ForbiddenException('Tu ne peux pas modifier ce produit');
    }
    Object.assign(product, updateDto);
    return this.productRepository.save(product);
  }

  // Supprime un produit (seulement le propriétaire)
  async remove(id: string, ownerId: string): Promise<void> {
    const product = await this.findOne(id);
    if (product.ownerId !== ownerId) {
      throw new ForbiddenException('Tu ne peux pas supprimer ce produit');
    }
    await this.productRepository.remove(product);
  }
}
