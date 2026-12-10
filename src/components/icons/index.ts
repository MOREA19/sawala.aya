import type { ComponentType } from "react";

import { CreativeIndividual, Business, LocalBrand, Startup } from "./audience";
import { SvgIcon, type IconProps } from "./base";
import { ArrowUpRight, Check, Close, Copy, Menu } from "./interface";
import { Develop, Discover, Explore, Refine } from "./process";
import {
  CreativeDesign,
  MaterialExploration,
  ProductDesign,
  ProductDevelopment,
} from "./services";
import { Facebook, Instagram, Mail } from "./social";
import { Collaboration, Exploration, FunctionIcon, Material } from "./values";

export {
  ArrowUpRight,
  Business,
  Check,
  Close,
  Collaboration,
  Copy,
  CreativeDesign,
  CreativeIndividual,
  Develop,
  Discover,
  Exploration,
  Explore,
  Facebook,
  FunctionIcon,
  FunctionIcon as Function,
  Instagram,
  LocalBrand,
  Mail,
  Material,
  MaterialExploration,
  Menu,
  ProductDesign,
  ProductDevelopment,
  Refine,
  Startup,
  SvgIcon,
  type IconProps,
};

export const iconRegistry = {
  productDesign: ProductDesign,
  productDevelopment: ProductDevelopment,
  creativeDesign: CreativeDesign,
  materialExploration: MaterialExploration,
  discover: Discover,
  explore: Explore,
  develop: Develop,
  refine: Refine,
  startup: Startup,
  localBrand: LocalBrand,
  business: Business,
  creativeIndividual: CreativeIndividual,
  collaboration: Collaboration,
  exploration: Exploration,
  function: FunctionIcon,
  material: Material,
  arrowUpRight: ArrowUpRight,
  copy: Copy,
  check: Check,
  instagram: Instagram,
  facebook: Facebook,
  mail: Mail,
  menu: Menu,
  close: Close,
} satisfies Record<string, ComponentType<IconProps>>;

export type IconName = keyof typeof iconRegistry;
