import {
  ValidationArguments,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';

@ValidatorConstraint({
  name: 'IsAfterDate',
  async: false,
})
export class IsAfterDate implements ValidatorConstraintInterface {
  validate(value: string, args: ValidationArguments): boolean {
    const [relatedPropertyName] = args.constraints;

    const relatedValue = (args.object as Record<string, unknown>)[
      relatedPropertyName
    ];

    if (!value || !relatedValue) return true;

    return (
      new Date(value).getTime() >= new Date(relatedValue as string).getTime()
    );
  }
}
