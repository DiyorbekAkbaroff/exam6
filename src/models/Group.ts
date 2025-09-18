import { DataTypes, Model } from 'sequelize';
import sequelize from '../db';
import { GroupAttributes } from '../types';
import Teacher from './Teacher';

class Group extends Model<GroupAttributes> implements GroupAttributes {
  public id!: number;
  public group_name!: string;
  public teacher_id!: number;
}

Group.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    group_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    teacher_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Teacher,
        key: 'id',
      },
      onDelete: 'CASCADE',
    },
  },
  {
    sequelize,
    modelName: 'Group',
    tableName: 'groups',
    timestamps: false,
  }
);

export default Group;
