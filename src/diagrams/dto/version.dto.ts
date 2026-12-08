import {
  IsArray,
  IsIn,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';
import type { EdgeDto, NodeDto } from './update-diagram.dto';

export class CreateVersionDto {
  @IsOptional()
  @IsString()
  @MaxLength(120)
  label?: string;
}

export class RenameVersionDto {
  @IsOptional()
  @IsString()
  @MaxLength(120)
  label?: string | null;
}

export const REPLACE_SOURCES = ['generation', 'sql', 'json'] as const;
export type ReplaceSource = (typeof REPLACE_SOURCES)[number];

export class ReplaceContentDto {
  @IsIn(REPLACE_SOURCES)
  source: ReplaceSource;

  @IsOptional()
  @IsString()
  @MaxLength(120)
  name?: string;

  @IsArray()
  nodes: NodeDto[];

  @IsArray()
  edges: EdgeDto[];

  @IsOptional()
  @IsString()
  @MaxLength(64)
  requestId?: string;
}
