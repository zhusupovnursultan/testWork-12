import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type RecipeDocument = Recipe & Document;

@Schema({ timestamps: true })
export class Recipe {
  @Prop({ required: true })
  title!: string;

  @Prop({ required: true })
  text!: string;

  @Prop({ required: true })
  imagePath!: string;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  author!: Types.ObjectId;
}

export const RecipeSchema = SchemaFactory.createForClass(Recipe);
