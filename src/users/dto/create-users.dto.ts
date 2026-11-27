import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MinLength,
  MaxLength,
  Matches,
  Validate,
  ValidationArguments,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';

@ValidatorConstraint({ name: 'MatchPassword', async: false })
class MatchPasswordConstraint implements ValidatorConstraintInterface {
  validate(passwordConfirmation: string, args: ValidationArguments) {
    const object = args.object as CreateUserDto;
    return object.password === passwordConfirmation;
  }

  defaultMessage() {
    return 'Password confirmation does not match password';
  }
}

export class CreateUserDto {
  @IsString()
  @IsNotEmpty({ message: 'Name is required' })
  @MaxLength(100, { message: 'Name maximum 100 characters' })
  name: string;

  @IsEmail({}, { message: 'Email format is invalid' })
  @IsNotEmpty({ message: 'Email is required' })
  email: string;

  @IsString()
  @IsNotEmpty({ message: 'Password is required' })
  @MinLength(8, { message: 'Password minimum 8 characters' })
  @MaxLength(32, { message: 'Password maximum 32 characters' })
  password: string;

  @IsString()
  @IsNotEmpty({ message: 'Password confirmation is required' })
  @Validate(MatchPasswordConstraint)
  password_confirmation: string;
}
